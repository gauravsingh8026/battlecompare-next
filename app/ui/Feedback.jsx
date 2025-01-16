'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useUser } from "@/app/context/UserContext";

const Feedback = () => {
    const { loggedIn } = useUser();
    const [isExpanded, setIsExpanded] = useState(false);
    const [feedback, setFeedback] = useState("");

    return (
        <>
            {loggedIn ? (
                <div className="p-4 w-full sm:w-96 shadow-md rounded-md">
                    <form className="flex flex-col space-y-4">
                        {!isExpanded ? (
                            <div
                                className="p-0 text-xs  border rounded-md cursor-text theme-textarea transition-all duration-300 flex items-center bg-gradient-to-r from-primaryText to-secondaryText border-[1px] border-transparent"
                                onClick={() => setIsExpanded(true)}
                            >
                                <div className="w-full h-full theme-bg rounded-md flex items-center p-1 px-2">
                                    Share your feedback...
                                </div>
                            </div>
                        ) : (
                            <textarea
                                placeholder="Share your feedback..."
                                className="p-2 theme-bg border rounded-md resize-none theme-textarea transition-all duration-300 h-32"
                                value={feedback}
                                onChange={(e) => setFeedback(e.target.value)}
                                onBlur={() => !feedback && setIsExpanded(false)}
                                autoFocus
                            />
                        )}
                        {isExpanded && (
                            <button
                                type="submit"
                                className="px-4 sm:px-6 py-2 rounded-lg font-semibold bg-secondary text-onSecondary"
                            >
                                Submit
                            </button>
                        )}
                    </form>
                </div>
            ) : (
                <div className="flex flex-col space-y-4 w-full sm:w-96">
                    <Link href="/login">
                        <button className="theme-btn-primary w-full">Login</button>
                    </Link>
                    <Link href="/signup">
                        <button className="theme-btn-secondary w-full">Sign Up</button>
                    </Link>
                </div>
            )}
        </>
    );
};

export default Feedback;
