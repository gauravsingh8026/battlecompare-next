"use client";

import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
    const [pageTitle, setPageTitle] = useState("BattleCompare"); // Default Title

    return (
      <ThemeContext.Provider value={{ pageTitle, setPageTitle }}>
        {children}
      </ThemeContext.Provider>
    );
}

export function useTheme() {
    return useContext(ThemeContext);
}
