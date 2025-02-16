'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useUser } from "@/app/context/UserContext";
import { db } from "@/app/services/firebase"; // Adjust the import path as necessary
import { collection, addDoc, serverTimestamp } from "firebase/firestore"; 


const Feedback = () => {
    const { user,loggedIn } = useUser();
    const [isExpanded, setIsExpanded] = useState(false);
    const [feedback, setFeedback] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [feedbackMessage, setFeedbackMessage] = useState('');
    useEffect(() => { 
        if (!feedbackMessage) return; // Prevent setting a timer when message is already empty

        const timer = setTimeout(() => {
            setFeedbackMessage("");
        }, 5000);
        return () => clearTimeout(timer);
    }, [feedbackMessage,setFeedbackMessage]);
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await addDoc(collection(db, "feedback"), {
                userId: user.uid,
                feedback: feedback.trim(),
                email: user.email || "", // Optional
                timestamp: serverTimestamp()
            });
            setFeedback("");
            setIsExpanded(false);
            setFeedbackMessage("Thank you for your feedback!");
        } catch (error) {
            setFeedbackMessage("An error occurred. Please try again later.");
            console.error("Error adding document: ", error);
        }
        setIsSubmitting(false);
    };

    return (
        <>
            {loggedIn ? (
                <div className="p-4 w-full sm:w-96 shadow-md rounded-md">
                    <form className="flex flex-col space-y-4" onSubmit={handleSubmit}>
                        <p className='theme-paragraph'>Got any suggestion?</p>
                        {!isExpanded ? (
                           <> <div
                                className="p-0 text-xs border rounded-md cursor-text theme-textarea transition-all duration-300  bg-gradient-to-r from-primaryText to-secondaryText border-[1px] border-transparent"
                                onClick={() => setIsExpanded(true)}
                            >
                                <div className="w-full h-full theme-bg rounded-md flex items-center p-1 px-2">
                                    Share your feedback...
                                </div>
                                
                            </div>
                                <small className='block'>{feedbackMessage}</small>
                            </>
                        ) : (
                            <textarea
                                className="p-4 theme-bg border rounded-md resize-none transition-all duration-300 h-32"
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
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? "Submitting..." : "Submit"}
                            </button>
                        )}
                    </form>
                </div>
            ) : (
                    <div className="flex flex-col space-y-4 w-full sm:w-96">
                        <p className='theme-paragraph'>Sign up or log in to compete with the best!</p>
                       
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
