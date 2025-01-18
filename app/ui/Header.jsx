"use client";


import { useUser } from "@/app/context/UserContext";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import ThemeSwitcher from "./ThemeSwitcher";
import { CgLogIn, CgLogOff } from "react-icons/cg";
import { FaHome } from "react-icons/fa";
import React, { useState,useRef, useEffect } from "react";
import { getPageTitle } from "@/app/utils/path";
import { ProfileMenu } from './ProfileMenu';
import { useResponsive } from '../hooks/useResponsive';
export default function Header({ params }) {

    const pathname = usePathname();
    const { user, signOut, loggedIn } = useUser();
    const pageTitle = getPageTitle(pathname);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { isMobile } = useResponsive();
    const menuRef = useRef(null);
    const avatarRef = useRef(null);
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                !isMobile &&
                isMenuOpen &&
                menuRef.current &&
                !menuRef.current.contains(event.target) &&
                avatarRef.current &&
                !avatarRef.current.contains(event.target)
            ) {
                setIsMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isMenuOpen, isMobile]);

    return (
        <header className=" p-2 sm:p-4 flex justify-between items-center shadow-md border-b-[2px] border-secondary border-opacity-20">
            <div className="flex gap-4 items-center">
                {/* Home Button */}

                <Link href="/" className="theme-btn-secondary rounded-md">
                    <FaHome />
                </Link>
                {/* Animated Title */}
                <motion.h2
                    key={pageTitle}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.5 }}
                    className="font-bold theme-heading"
                >
                    {pageTitle}
                </motion.h2>
            </div>

            <motion.div
                key="headerButtons"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.5 }}
                className="flex gap-4 items-center">
                <ThemeSwitcher />

                {/* Profile/Login */}
                {loggedIn ? (
                    <div className="relative">
                        <button
                            onClick={toggleMenu}
                            className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                            ref={avatarRef}
                        >
                            <motion.img
                                src={user.photoURL || "/avatar.svg"}
                                className="max-w-10 h-10 rounded-full border-2 object-cover"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3 }}
                            />
                        </button>
                        <ProfileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} isMobile={isMobile} menuRef={menuRef} />
                    </div>
                ) : (
                    <Link href="/login" className="theme-btn-secondary flex gap-2 items-center px-4 py-2 rounded-md"><CgLogIn /><span className="hidden sm:inline">
                        Login
                    </span></Link>
                )}
            </motion.div>
        </header>
    );
}
