# ShareOff

A fun and interactive stock market comparison game built with Next.js. Test your knowledge of stock prices by guessing which stock is worth more in a "higher or lower" style game format.

## Features

### Stock Market Games
The homepage opens directly into NASDAQ Easy on a first visit. Choose another
mode from the market selector above the cards; the next visit starts a fresh
round in that mode. Shared matchup URLs always open the specified pair when
quotes are available.

Choose **Higher** or **Lower** (or use ↑ / ↓) for the second stock. Tap the
info button for company details, or **How to play** for scoring rules.

- **NASDAQ Price Guessing Game**
  - Easy Mode: Popular NASDAQ stocks
  - Difficult Mode: Extended NASDAQ stock list
- **NSE (Indian Stock Market) Games**
  - Nifty 50: Top 50 Indian stocks
  - Indian Brands: Daily-use brand stocks
- **1v1 Stock Duel** (`/duel`): match with another guest in the same market. Both players
  compare the same frozen prices for five rounds, 15 seconds per round. The server
  awards one point per correct guess. Ties are draws; leaving explicitly forfeits.

### Word Guessing Game
- Guess 5-letter words in 7 tries
- Support for multiple languages (English, Dutch, Romanian, Swedish)
- 6-letter word variant available

### Game Mechanics
- **Solo stock games:**
  - Start with 150 points. Correct guesses earn 10 points, misses cost 50.
  - A miss resets the current streak, not the total number of correct answers.
  - Celebrate 5, 10, 25, 50 and every further 25 correct guesses in a row.
  - The deck reshuffles as needed. The run ends at zero points and shows your longest streak.

- **High Score System:**
  - Personal high scores tracked per user
  - Global leaderboard rankings
  - Rankings use total correct guesses per run, not points or longest streak.
  - The guess that beats an existing personal best earns 50 points instead of 10.

- **User Features:**
  - User authentication with Firebase
  - Personal profile with high scores
  - Dark/Light theme support
  - Responsive design for mobile and desktop
  - Share functionality for achievements
  - Animated feedback with Giphy integration

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **UI Library:** React 18
- **Styling:** Tailwind CSS
- **Authentication & Database:** Firebase (Auth & Firestore)
- **Stock Data:** Yahoo Finance API (`yahoo-finance2`)
- **Animations:** Framer Motion
- **Charts:** Recharts
- **Storage:** AWS S3 (for company logos)
- **Hosting:** Cloudflare Workers via `@opennextjs/cloudflare`
- **Content:** MDX support for blog posts

## Prerequisites

- Node.js 22+ and npm/yarn
- Firebase project with Authentication and Firestore enabled
- Giphy API key (optional, for animated feedback)
- AWS S3 bucket (optional, for company logos)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/gauravsingh8026/battlecompare-next.git
cd battlecompare-next
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy `.env.example` to `.env.local` and fill in values:

```bash
cp .env.example .env.local
```

Important public vars:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site origin for SEO, Open Graph, sitemap, and share links (no trailing slash). Falls back to `https://shareoff.pages.dev` when unset. |
| `NEXT_PUBLIC_FIREBASE_*` | Firebase web client config |
| `NEXT_PUBLIC_GIPHY_KEY` | Optional animated feedback |
| `FIREBASE_ADMIN_SERVICE_ACCOUNT` | Server-only JSON for production 1v1 duels |

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Test and deploy 1v1

Open `/duel` in two tabs and choose the same market in both. With `npm run dev`
and no server credentials, rooms live in one process and reset on restart.
To test shared storage locally, set `FIRESTORE_EMULATOR_HOST=localhost:8080`
and `NEXT_PUBLIC_FIREBASE_PROJECT_ID` for a running Firestore emulator.

For production, use Node 22+ and configure Firestore **before enabling public play**:

1. Keep `privateDuels` inaccessible to all browser/mobile clients in Firestore rules.
   Check for broad wildcard grants, which would also expose answers and guest IDs.
   Only the server accesses this collection through the Admin SDK.
2. Set `FIREBASE_ADMIN_SERVICE_ACCOUNT` in the server environment to a service
   account JSON string with Firestore access. Never prefix it with `NEXT_PUBLIC_`
   or commit it. Local development also uses shared storage if this is set.
3. Enable Firestore TTL for `privateDuels.expiresAt` to remove old rooms. The
   app rejects rooms after ten minutes even if deletion hasn't happened yet.

Production matchmaking requires shared storage; it will not silently split the
queue across Workers isolates. Solo games do not require Admin credentials.
Yahoo quote summaries and weekly charts share 15-minute per-process caches.

### 5. Build for production (Node)

```bash
npm run build
npm start
```

## Deploy on Cloudflare (Workers / Pages)

This app uses **API routes and SSR** (stock quotes, duel matchmaking, OG images),
so it is **not** a static export. Deploy with OpenNext for Cloudflare Workers.

### Build command / output

| Setting | Value |
| --- | --- |
| **Build command** | `npm run cf-build` (OpenNext; writes `.open-next`) |
| **Deploy command** | `npx wrangler deploy` |
| **Preview command** | `npx wrangler preview` |
| **Worker entry / assets** | `.open-next/worker.js` and `.open-next/assets` (`wrangler.jsonc`) |

`npm run build` stays a Next.js build, because OpenNext calls it. `wrangler.jsonc`
runs `npm run cf-build` during `wrangler deploy` and `wrangler preview`, so the
Worker entrypoint is generated even when the dashboard build command is empty or
still `npm run build`.

Branch previews need the `previews` block in `wrangler.jsonc`. Without it,
Workers Builds fails with `Your Wrangler configuration is missing a previews block`.

Do **not** use the Cloudflare Pages **Next.js (Static HTML Export)** preset.
That preset runs `npx next build` and uploads `out/`. This app has no static
export, so Pages fails with a missing `out` directory.

### Cloudflare dashboard (Workers)

1. In **Workers & Pages**, create or open a **Worker** (not a static Pages project)
   and connect this GitHub repo. Production branch: `main`.
2. Worker name should match `wrangler.jsonc` (`shareoff`), or update that `name` and the `WORKER_SELF_REFERENCE` service together.
3. Build command: `npm run cf-build`. Deploy command: `npx wrangler deploy`. Preview command: `npx wrangler preview`.
4. Add **build** variables from `.env.example`, especially `NEXT_PUBLIC_SITE_URL`
   and the `NEXT_PUBLIC_FIREBASE_*` keys. Also add the same values as Worker
   **runtime** variables/secrets where the server needs them
   (`FIREBASE_ADMIN_SERVICE_ACCOUNT` for 1v1).
5. Compatibility flags must include `nodejs_compat` (already set in `wrangler.jsonc`).
6. Retry the failed deployment.

### CLI deploy

```bash
npm install
npm run deploy
```

`npm run preview` builds and runs the Worker locally for a production-like check.

## Project Structure

```
shareoff/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── game/              # Game pages
│   ├── leaderboard/       # Leaderboard pages
│   ├── login/             # Authentication pages
│   ├── ui/                # React components
│   └── word-game/         # Word guessing game
├── context/               # React context providers
├── hooks/                 # Custom hooks
├── services/              # API services and game logic
├── utils/                 # Helpers (including site URL / SEO)
├── public/                # Static assets (OG image: public/assets/shareoff-og.png)
├── open-next.config.ts    # OpenNext Cloudflare adapter
└── wrangler.jsonc         # Cloudflare Worker config
```

## Game Variants

Defined in `services/gameVariants.js`:

- **nasdaq-price**: NASDAQ stock comparison (`easy`, `difficult`)
- **indian-stocks**: NSE (`nifty50`, `indian-brands`)

## Available Scripts

- `npm run dev` — Next.js dev server
- `npm run build` — Next.js production build (OpenNext calls this)
- `npm run build:next` — Next.js production build only
- `npm start` — Serve the Next.js build locally
- `npm run lint` — ESLint
- `npm test` — Jest (watch)
- `npm run cf-build` — OpenNext Cloudflare build → `.open-next`
- `npm run preview` — OpenNext build + local Workers preview
- `npm run deploy` — OpenNext build + deploy to Cloudflare

## API Routes

- `/api/nasdaq/*` — NASDAQ stock data
- `/api/nse/*` — NSE stock data
- `POST /api/duel` — guest matchmaking, polling, answers and forfeits
- `/api/word-game/*` — Word guessing game
- `/api/og` — Dynamic Open Graph images for matchups
- `/api/log-error` — Error logging

## License

This project is private. All rights reserved.

## Author

**Gaurav** - [@Leapofcode](https://x.com/Leapofcode)

## Acknowledgments

- Stock data provided by Yahoo Finance
- Company logos from [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:SVG_logos_of_companies_of_India)
- Giphy for animated feedback
- Firebase for authentication and database
