'use client';

import { useEffect } from "react";
import { useUser } from "@/app/context/UserContext";
import { useRouter } from "next/navigation";
const LogoutPage = () => {
    const navigate = useRouter(); // Initialize useRouter
    const { signOut } = useUser();

    useEffect(() => {
        const handleLogout = async () => {
            await signOut();
            navigate.replace("/login");
        };

        handleLogout();
    }, []);

    return <p>Logging out...</p>;
};

export default LogoutPage;
