// 'use client';

import { redirect } from 'next/navigation';
import {gameVarinats} from '@/app/services/gameVariants'
export default function GameToVariantRedirect({ params }) {
    const { gamePath } = params;
    const game = gameVarinats.find(game => game.path === gamePath);
    if (!game) {
        return redirect('/404');
    }
    redirect(`/game/${gamePath}/${game.variants[0]}`);
}
