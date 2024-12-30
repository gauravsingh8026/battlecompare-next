'use client';

import Link from 'next/link';
import { redirect } from 'next/navigation';

export default function Home() {
  return <Link href="/game-selection">Nasdaq Price Game</Link>
}
