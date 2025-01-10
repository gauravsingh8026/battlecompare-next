'use client';
import Head from "next/head";
import { useTheme } from "@/app/context/ThemeContext";

export default function DynamicTitle() {
  const { pageTitle } = useTheme();
  return (
    <Head>
      <title>{pageTitle}</title>
    </Head>
  );
}
