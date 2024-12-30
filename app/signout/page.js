'use client';

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "@/app/context/UserContext";
import { redirect as navigate } from "next/navigation";
const LogoutPage = () => {
    const { signOut } = useUser();

    useEffect(() => {
        const handleLogout = async () => {
            await signOut();
            navigate("/login");
        };

        handleLogout();
    }, [signOut, navigate]);

    return <p>Logging out...</p>;
};

export default LogoutPage;
