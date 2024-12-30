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
import { redirect as navigate } from "next/navigation";
import Link from "next/link";

const LoginPage = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const { user, signOut } = useUser();
    useEffect(() => {
        if (user) {

            signOut();
        }
    }, [])

    const handleAuth = async () => {
        try {

            await signInWithEmailAndPassword(auth, email, password);
            console.log("User logged in");

            // setError("");
            // window.location = "/";
            navigate("/"); // Navigate without reloading the app.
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
            navigate("/"); // Navigate without reloading the app.

        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="">
            <div className="max-w-md mx-auto p-6 bg-white shadow-lg rounded-lg mb-4">
                <h2 className="text-2xl font-bold text-center mb-6">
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
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
                    >
                        Log In
                    </button>
                    <Link href="/signup">Don't have an account? Sign Up</Link>
                </form>

                <button
                    onClick={handleGoogleSignIn}
                    className="w-full mt-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                    Sign in with Google
                </button>
                <p className="mt-4 text-center text-sm text-blue-500">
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
                <Link href={"/"} className=""><span className="text-sm text-center text-gray-500 font-semibold">Continue as Guest</span></Link>
            </div>
        </div>
    );
};

export default LoginPage;
