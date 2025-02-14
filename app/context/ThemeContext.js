"use client";

import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [pageTitle, setPageTitle] = useState("BattleCompare"); // Default Title
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") || "dark-dark";
    }
    return "";
  });
  // useEffect(() => {
  //   if (theme) {
  //     document.body.setAttribute("data-theme", theme);
  //     localStorage.setItem("theme", theme);
  //   } else {
  //     document.body.removeAttribute("data-theme");
  //     localStorage.removeItem("theme");
  //   }
  // }, [theme]);
  return (
    <ThemeContext.Provider value={{ pageTitle, setPageTitle, theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
