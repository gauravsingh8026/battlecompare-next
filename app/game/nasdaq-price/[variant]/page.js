'use client';

import NasdaqPriceGame from '@/components/NasdaqPriceGame';

export default function NasdaqPriceVariantPage({ params }) {
    const { variant } = params; // Access the variant from the URL
    return <NasdaqPriceGame variantParam={variant} />;
}
