import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "@/app/styles/theme.css";
import { UserProvider } from "@/app/context/UserContext";
import { HighscoreProvider } from "@/app/context/HighscoreContex";
import { ThemeProvider } from "@/app/context/ThemeContext";
import Header from "@/app/ui/Header";
import React from "react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from '@vercel/analytics/next';
import { NewThemeProvider } from "./context/NewThemeProvider";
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
export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 2,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ECEFF1" },
    { media: "(prefers-color-scheme: dark)", color: "#111827" },
  ],
  // Also supported but less commonly used
  // interactiveWidget: 'resizes-visual',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <UserProvider>
          <HighscoreProvider>
            <NewThemeProvider>
              <ThemeProvider>
                <Header />
                <main
                  role="main"
                  className="px-4 h-mainheight  overflow-x-hidden mt-headerHight"
                >
                  {children}
                  <SpeedInsights />
                  <Analytics />
                </main>
              </ThemeProvider>
            </NewThemeProvider>
          </HighscoreProvider>
        </UserProvider>
      </body>
    </html>
  );
}
