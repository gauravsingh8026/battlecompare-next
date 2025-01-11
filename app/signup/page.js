'use client';

import React, { useEffect, useState } from "react";
import { auth } from "@/app/services/firebase";
import {
    createUserWithEmailAndPassword,

    signInWithPopup,
    GoogleAuthProvider,
} from "firebase/auth";
import { useUser } from '@/app/context/UserContext';
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useTheme } from "./context/ThemeContext";

const SignupPage = () => {
    const navigate = useRouter(); // Initialize useRouter
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const { user, signOut } = useUser();
      const {setPageTitle} = useTheme();
    
    useEffect(() => {
        if (user) {

            signOut();
        }
        const unsubscribe = () => {
          setPageTitle("BattleCompare"); // Change title dynamically
        };
        return unsubscribe;
    }, [])

    const handleAuth = async () => {
        try {

            await createUserWithEmailAndPassword(auth, email, password);
            console.log("User signed up");

            // setError("");
            // window.location = "/";
            navigate.replace("/"); // Navigate without reloading the app.
        } catch (err) {
            setError(err.message);
        }
    };



    const handleGoogleSignIn = async () => {
        const provider = new GoogleAuthProvider();
        try {
            await signInWithPopup(auth, provider);
            console.log("User signed in with Google");
            // window.location = "/";
            navigate.replace("/"); // Navigate without reloading the app.

        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="pt-4">
            <div className="theme-bg max-w-md mx-auto p-6 shadow-lg rounded-lg mb-4">
                <h2 className="text-2xl font-bold text-center mb-6 theme-heading">
                    Sign Up
                </h2>
                {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        handleAuth();
                    }}
                    className="space-y-4"
                >
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="theme-bg w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium  mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="theme-bg w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-blue-500 theme-btn-primary py-2 rounded-lg "
                    >
                        Sign Up
                    </button>
                    <div>
                        <Link href="/login" className="theme-link">Already have an account? Login</Link>
                    </div>
                </form>

                <button
                    onClick={handleGoogleSignIn}
                    className="w-full mt-4 py-2 theme-btn-secondary rounded-lg"
                >
                    Sign up with Google
                </button>

            </div>

        </div>
    );
};

export default SignupPage;
