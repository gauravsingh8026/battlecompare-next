"use client";
import React, { useState, useEffect } from "react";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { db } from "@/app/services/firebase";
import { TfiCup } from "react-icons/tfi";
import Avatar from "./Avatar";
import { useUser } from "../context/UserContext";
import ReplaceWithLinks from "../utils/ReplaceWithLinks";
const TableLoader = () => {
    return <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(6)].map((_, index) => (
            <div
                key={index}
                className="relative flex items-center px-5 py-4 rounded-lg shadow-md theme-secondary-bg"
            >
                {/* Avatar Placeholder */}
                <div className="flex-none w-12 h-12 mr-4 rounded-full bg-gray-300 dark:bg-gray-700"></div>

                {/* Text Placeholder */}
                <div className="flex-1">
                    <div className="h-4 bg-gray-300 dark:bg-gray-700 w-3/4 mb-2 rounded"></div>
                    <div className="h-3 bg-gray-300 dark:bg-gray-700 w-1/2 rounded"></div>
                </div>
            </div>
        ))}
    </div>
}
const Leaderboard = ({ game, defaultVariant, initialData,phrase }) => {
    const [activeTab, setActiveTab] = useState(0);
    const [leaderboardData, setLeaderboardData] = useState(initialData);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const {user, loggedIn} = useUser();
    const variants = game?.variants || [];



    useEffect(() => {
        if (!variants[activeTab]) return;

        const variant = variants[activeTab];
        const scoresRef = collection(db, "leaderboards", game.key, variant);
        const scoresQuery = query(scoresRef, orderBy("score", "desc"));

        setLoading(true);

        // Attach Firebase real-time listener
        const unsubscribe = onSnapshot(scoresQuery, (snapshot) => {
            const updatedData = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
            setLeaderboardData(updatedData);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching real-time leaderboard:", error);
            setError("Failed to fetch leaderboard data.");
            setLoading(false);
        });

        return () => unsubscribe(); // Cleanup on unmount
    }, [activeTab]);

    return (
        <div className="w-full sm:w-3/4 lg:w-2/3 mx-auto p-6 theme-bg rounded-lg shadow-lg">
            <h2 className="text-center text-xl font-bold mb-6 theme-heading">{game.name}</h2>

            <div className="flex flex-wrap justify-center mb-4 gap-2">
                {variants.map((variant, index) => (
                    <button
                        key={variant}
                        onClick={() => setActiveTab(index)}
                        className={`theme-btn-primary px-4 py-2 mx-1 text-sm font-medium capitalize ${activeTab === index ? "opacity-100" : "opacity-75 hover:opacity-90"
                            }`}
                    >
                        {variant}
                    </button>
                ))}
            </div>
            {phrase && !loggedIn && <p className="text-center theme-paragraph mb-4"><ReplaceWithLinks text={phrase}/></p>}
            <div>
                {loading ? (
                    <TableLoader />
                ) : error ? (
                    <p className="text-red-500 text-center font-semibold">{error}</p>
                ) : leaderboardData.length === 0 ? (
                    <p className="text-center theme-paragraph">No data available for this variant.</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {leaderboardData.map((entry, index) => (
                            <div
                                key={entry.id}
                                className={`relative flex items-center px-5 py-4 rounded-lg shadow-md transition-all duration-300 border-2 ${entry.userId === user.uid ? "border-dashed":"border-transparent"} ${index === 0
                                        ? "theme-gold-bg"
                                        : index === 1
                                            ? "theme-silver-bg"
                                            : index === 2
                                                ? "theme-bronze-bg"
                                                : "theme-secondary-bg"
                                    } hover:scale-105`}
                            >
                                
                                <Avatar  imageUrl={entry.photoURL} name={entry.userName} className="mr-4"/>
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

export default Leaderboard;
