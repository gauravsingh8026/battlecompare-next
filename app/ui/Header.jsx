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
import Avatar from "./Avatar";
import { UserPlus } from "lucide-react";

export default function Header() {
   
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
    // Close menu on route change
    useEffect(() => {
        setIsMenuOpen(false);
    }, [pathname]);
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
        

        const handleScroll = () => {
            if (isMenuOpen) {
                setIsMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('scroll', handleScroll);
      
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('scroll', handleScroll);
           
        };
    }, [isMenuOpen, isMobile]);
    return (
        <header role="banner" className=" p-2 sm:p-4 flex justify-between items-center shadow-md border-b-[2px] border-secondary border-opacity-20 fixed top-0 left-0 right-0 z-50">
            <div className="flex gap-4 items-center">
                {/* Home Button */}

                <Link href="/" className="rounded-full bg-secondary text-onSecondary flex items-center justify-center w-[40px] h-[40px]">
                    <FaHome />
                </Link>
                {/* Animated Title */}
                <motion.h2
                    key={pageTitle}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.5 }}
                    className="text-base sm:text-2xl font-bold uppercase text-primaryText"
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
                            
                            ref={avatarRef}
                        >
                            <Avatar imageUrl={user.photoURL} name={user.displayName} />
                            {/* <motion.img
                                src={user.photoURL || "/avatar.svg"}
                                className="max-w-10 h-10 rounded-full border-2 object-cover"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3 }}
                            /> */}
                        </button>
                        <ProfileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} isMobile={isMobile} menuRef={menuRef} />
                    </div>
                ) : (
                        
                            pathname.startsWith("/login") ? (
                            <Link href="/signup" className="theme-btn-secondary flex gap-2 items-center px-4 py-2 rounded-md"><UserPlus /><span className="hidden sm:inline">
                                    Sign Up
                                </span></Link>
                            ):(

                                <Link href="/login" className="theme-btn-secondary flex gap-2 items-center px-4 py-2 rounded-md"><CgLogIn /><span className="hidden sm:inline">
                                    Login
                                </span></Link>
                            )
                        
                )}
            </motion.div>
        </header>
    );
}
