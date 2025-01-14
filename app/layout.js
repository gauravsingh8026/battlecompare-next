import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "@/app/styles/theme.css";
import { UserProvider } from "@/app/context/UserContext";
import { HighscoreProvider } from "@/app/context/HighscoreContex";
import { ThemeProvider } from "@/app/context/ThemeContext";
import Header from "@/app/ui/Header";
import React from "react";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
export async function generateMetadata({ params, searchParams }) {
  // console.log(await params, await searchParams);
  return {
    title: "BattleCompare",
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <UserProvider>
          <HighscoreProvider>
            <ThemeProvider>
              <Header />
              <main className="h-mainheight px-4 pt-4 sm:px-6 sm:pt-6 overflow-x-hidden">
                {children}
              </main>
            </ThemeProvider>
          </HighscoreProvider>
        </UserProvider>
      </body>
    </html>
  );
}
