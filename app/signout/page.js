import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "@/context/UserContext";

const LogoutPage = () => {
    const { signOut } = useUser();
    const navigate = useNavigate();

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
