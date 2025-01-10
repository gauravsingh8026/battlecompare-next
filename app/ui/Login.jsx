'use client';

import React, { useEffect, useState } from "react";
import { auth } from "@/app/services/firebase";
import {
    signInWithEmailAndPassword,
    sendPasswordResetEmail,
    signInWithPopup,
    GoogleAuthProvider,
} from "firebase/auth";
import { useUser } from '@/app/context/UserContext';
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useTheme } from "@/app/context/ThemeContext";

const Login = () => {
    const { setPageTitle } = useTheme();

    const router = useRouter(); // Initialize useRouter
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const { user, signOut } = useUser();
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

            await signInWithEmailAndPassword(auth, email, password);
            console.log("User logged in");
            router.replace("/"); // Navigate without reloading the app.
        } catch (err) {
            setError(err.message);
        }
    };

    const handlePasswordReset = async () => {
        try {
            await sendPasswordResetEmail(auth, email);
            alert("Password reset email sent!");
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
            router.replace("/"); // Navigate without reloading the app.
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="pt-4">
            <div className="max-w-md mx-auto p-6 theme-bg shadow-lg rounded-lg mb-2">
                <h2 className="text-2xl font-bold text-center mb-6 theme-heading">
                    Login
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
                        <label className="block text-sm font-medium  mb-1">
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
                        className="w-full text-white py-2 rounded-lg theme-btn-primary"
                    >
                        Log In
                    </button>
                    <div>
                        <Link href="/signup" className="theme-link">Don't have an account? Sign Up</Link>
                    </div>
                </form>

                <button
                    onClick={handleGoogleSignIn}
                    className="w-full mt-4 py-2 text-white rounded-lg theme-btn-secondary"
                >
                    Sign in with Google
                </button>
                <p className="mt-4 text-center text-sm theme-link-secondary">
                    <a
                        href="#"
                        onClick={(e) => {
                            e.preventDefault();
                            handlePasswordReset();
                        }}
                        className="hover:underline"
                    >
                        Forgot/Reset Password?
                    </a>
                </p>

            </div>
            <div className="max-w-md mx-auto text-center">
                <Link href={"/"} className=""><span className="text-sm text-center theme-link-secondary font-semibold">Continue as Guest</span></Link>
            </div>
        </div>
    );
};

export default Login;
