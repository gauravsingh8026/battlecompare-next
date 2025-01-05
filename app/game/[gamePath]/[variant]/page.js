'use client';

import NasdaqPriceGame from '@/app/ui/NasdaqPriceGame';
import React from 'react';
import { redirect, useSearchParams } from "next/navigation";
import { gameVarinats } from "@/app/services/gameVariants";
import { useEffect } from "react";
import { useTheme } from '@/app/context/ThemeContext';
export default function NasdaqPriceVariantPage({ params }) {
    const searchParams = useSearchParams();
    const { gamePath, variant } = React.use(params); // Access the variant from the URL
        const game = gameVarinats.find(game => game.path === gamePath);
    
    const {setPageTitle} = useTheme();
    useEffect(() => {
        const unsubscribe = () => {
            setPageTitle(`${game.name} - ${variant}`); // Change title dynamically
        }
        return unsubscribe;
      }, [game, variant]);
    switch (gamePath) {
        case 'nasdaq-price':
            return <NasdaqPriceGame variantParam={variant} searchParams={searchParams} />;
        default:
            redirect('/404');
    }
}
