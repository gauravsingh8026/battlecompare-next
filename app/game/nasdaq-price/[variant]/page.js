'use client';

import NasdaqPriceGame from '@/components/NasdaqPriceGame';
import React from 'react';
import { useRouter } from 'next/navigation';
import { useSearchParams } from "next/navigation";
export default function NasdaqPriceVariantPage({ params }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { variant } = React.use(params); // Access the variant from the URL
    return <NasdaqPriceGame variantParam={variant} searchParams={searchParams} />;
}
