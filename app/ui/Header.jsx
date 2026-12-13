"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TrendingUp, Users, UserRound } from "lucide-react";
import { useUser } from "@/context/UserContext";
import { useResponsive } from "@/hooks/useResponsive";
import { ProfileMenu } from "./ProfileMenu";
import Avatar from "./Avatar";
import ThemeSwitcher from "./ThemeSwitcher";
import GamePicker from "./GamePicker";
import styles from "./arena.module.css";

export default function Header() {
  const pathname = usePathname();
  const { user, loggedIn } = useUser();
  const { isMobile } = useResponsive();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const avatarRef = useRef(null);
  const playing = pathname === "/" || pathname.startsWith("/game/");
  const signup = pathname.startsWith("/login");

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    function outside(event) {
      if (!menuRef.current?.contains(event.target) && !avatarRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }
    function escape(event) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main">
        <Link href="/" prefetch={false} className={styles.brand} aria-label="BattleCompare home">
          <span><TrendingUp size={24} strokeWidth={3} /></span>BattleCompare
        </Link>
        {playing ? (
          <Link className={styles.duelLink} href="/duel">
            <Users size={17} strokeWidth={2.5} /> 1v1<span>Duel</span>
          </Link>
        ) : <GamePicker />}
        <ThemeSwitcher />
        {loggedIn ? (
          <div className="relative">
            <button ref={avatarRef} aria-label="Profile" aria-expanded={open} onClick={() => setOpen(!open)}>
              <Avatar imageUrl={user.photoURL} name={user.displayName} />
            </button>
            {open && <ProfileMenu isOpen onClose={() => setOpen(false)} isMobile={isMobile} menuRef={menuRef} />}
          </div>
        ) : (
          <Link href={signup ? "/signup" : "/login"} className={styles.login} aria-label={signup ? "Sign up" : "Log in"}>
            <UserRound size={17} /><span>{signup ? "Sign up" : "Log in"}</span>
          </Link>
        )}
      </nav>
    </header>
  );
}
