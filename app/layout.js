import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "@/app/styles/theme.css";
import { UserProvider } from "@/context/UserContext";
import { HighscoreProvider } from "@/context/HighscoreContex";
import { ThemeProvider } from "@/context/ThemeContext";
import Header from "@/app/ui/Header";
import React from "react";
import { NewThemeProvider } from "@/context/NewThemeProvider";
import { getSiteUrl, OG_IMAGE_PATH, SITE_NAME, TWITTER_SITE, siteUrl } from "@/utils/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Which stock has the higher share price? Play a quick round of Higher or Lower with NASDAQ or Indian stocks.",
  applicationName: SITE_NAME,
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} - Stock Market Trivia`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: TWITTER_SITE,
    images: [OG_IMAGE_PATH],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  manifest: "/manifest.json",
  alternates: {
    canonical: siteUrl("/"),
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 2,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ECEFF1" },
    { media: "(prefers-color-scheme: dark)", color: "#111827" },
  ],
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
                </main>
              </ThemeProvider>
            </NewThemeProvider>
          </HighscoreProvider>
        </UserProvider>
      </body>
    </html>
  );
}
