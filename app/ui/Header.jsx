"use client";

import { useTheme } from "@/app/context/ThemeContext";
import { useUser } from "@/app/context/UserContext";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import ThemeSwitcher from "./ThemeSwitcher";
import { CgLogIn, CgLogOff, CgLogOut } from "react-icons/cg";
import { FaHome } from "react-icons/fa";
export default function Header() {
    const { pageTitle } = useTheme();
    const { user, signOut, loggedIn } = useUser();
    const pathname = usePathname();
    const gameType = pathname.startsWith("/game/") ? pathname.split("/")[2] : null;

    return (
        <header className=" p-2 sm:p-4 flex justify-between items-center shadow-md">
            <div className="flex gap-4 items-center">
                {/* Home Button */}

            <Link href="/" className="theme-btn-secondary rounded-md">
                    <FaHome />
            </Link>
            {/* Animated Title */}
            <motion.h1
                key={pageTitle} // This makes Framer Motion re-animate when title changes
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.5 }}
                    className="font-bold theme-heading"
            >
                {pageTitle}
            </motion.h1>
            </div>

            <div className="flex gap-4 items-center">
                <ThemeSwitcher/>
                {/* Conditionally Show Leaderboard Button
                {gameType && (
                    <Link href={`/leaderboard/${gameType}`} className="theme-btn-secondary px-4 py-2 rounded-md">
                        Leaderboard
                    </Link>
                )} */}
                
                {/* Profile/Login */}
                {loggedIn ? (
                    <div className="flex items-center gap-3">
                        <motion.img
                            src={user.photoURL || "/avatar.svg"}
                            className="max-w-10 h-10 rounded-full border-2 object-cover"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3 }}
                        />
                        <Link href="/signout" className="hidden sm:flex theme-btn-secondary rounded-md  gap-2 items-center">
                            <CgLogOff />
                            <span className="hidden sm:inline">Logout</span>
                        </Link>
                    </div>
                ) : (
                        <Link href="/login" className="theme-btn-secondary flex gap-2 items-center px-4 py-2 rounded-md"><CgLogIn /><span className="hidden sm:inline">
                            Login
                        </span></Link>
                )}
            </div>
        </header>
    );
}
