'use client';
import React from 'react';
import Link from 'next/link';
import { useUser } from "@/app/context/UserContext";

const Feedback = () => {
    const {  loggedIn } = useUser();
    return (
        <>
            {loggedIn ? (
                    <div className="p-8 w-full sm:w-96 theme-secondary-bg shadow-md rounded-md">
                <form className="flex flex-col space-y-4">
                    <textarea 
                        placeholder="Your feedback" 
                        required 
                        className="p-4 theme-bg border rounded-md resize-none h-32 theme-textarea"
                    ></textarea>
                    <button 
                        type="submit" 
                        className="px-4 sm:px-6 py-2 rounded-lg font-semibold bg-secondary text-onSecondary"
                    >
                        Submit
                    </button>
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