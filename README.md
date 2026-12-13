# BattleCompare

A fun and interactive stock market comparison game built with Next.js. Test your knowledge of stock prices by guessing which stock is worth more in a "higher or lower" style game format.

🌐 **Live Demo:** [https://battlecompare.vercel.app/](https://battlecompare.vercel.app/)

## 🎮 Features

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

## 🛠️ Tech Stack

- **Framework:** Next.js 15.1.6 (App Router)
- **UI Library:** React 18.2.0
- **Styling:** Tailwind CSS 3.4.1
- **Authentication & Database:** Firebase (Auth & Firestore)
- **Stock Data:** Yahoo Finance API (yahoo-finance2)
- **Animations:** Framer Motion 11.15.0
- **Charts:** Recharts 2.15.1
- **Storage:** AWS S3 (for company logos)
- **Analytics:** Vercel Analytics & Speed Insights
- **Content:** MDX support for blog posts

## 📋 Prerequisites

- Node.js 22+ and npm/yarn
- Firebase project with Authentication and Firestore enabled
- Giphy API key (optional, for animated feedback)
- AWS S3 bucket (optional, for company logos)

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/battlecompare-next.git
cd battlecompare-next
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
```

### 3. Set up environment variables

Create a `.env.local` file in the root directory:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_firebase_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENTID=your_firebase_measurement_id

# Giphy API (Optional)
NEXT_PUBLIC_GIPHY_KEY=your_giphy_api_key

# Logos only: no FMP API key is needed for stock prices.
FMP_IMAGE_PATH=https://images.financialmodelingprep.com/symbol
# AWS S3 (Optional - for caching company logos)
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
AWS_S3_BUCKET_NAME=your_s3_bucket_name

# API Base URL (Optional - defaults to localhost:3000/api)
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api

# Firebase Emulator (Optional - for local development)
NEXT_PUBLIC_FIREBASE_MODE=emulator
```

### 4. Run the development server

```bash
npm run dev
# or
yarn dev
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
   The two queue pointers are reused. Budget for Firestore reads during polling.

Production matchmaking requires shared storage; it will not silently split the
queue across serverless instances. Solo games do not require Admin credentials.
Yahoo quote summaries and weekly charts share 15-minute per-process caches.
Chart metadata supplies a fallback price when summaries are unavailable; if
both Yahoo endpoints fail, prices are not fabricated.

### 5. Build for production

```bash
npm run build
npm start
# or
yarn build
yarn start
```

## 📁 Project Structure

```
battlecompare-next/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── game/              # Game pages
│   ├── leaderboard/       # Leaderboard pages
│   ├── login/             # Authentication pages
│   ├── profile/           # User profile
│   ├── ui/                # React components
│   └── word-game/         # Word guessing game
├── context/               # React context providers
├── hooks/                 # Custom React hooks
├── services/              # API services and utilities
│   ├── api.js            # API client
│   ├── firebase.js       # Firebase configuration
│   ├── gameVariants.js   # Game configuration
│   └── word-game/        # Word game logic
├── utils/                 # Utility functions
│   ├── data/             # Static data (stock symbols, etc.)
│   └── cache.js          # Caching utilities
└── public/                # Static assets
```

## 🎯 Game Variants

The game supports multiple variants defined in `services/gameVariants.js`:

- **nasdaq-price**: NASDAQ stock comparison
  - `easy`: Popular stocks
  - `difficult`: Extended stock list
- **indian-stocks**: Indian stock market (NSE)
  - `nifty50`: Top 50 stocks
  - `indian-brands`: Daily-use brand stocks

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run tests in watch mode

## 🧪 Testing

The project uses Jest and React Testing Library for testing:

```bash
npm test
```

## 📝 API Routes

The application includes several API routes:

- `/api/nasdaq/*` - NASDAQ stock data endpoints
- `/api/nse/*` - NSE (Indian stock market) endpoints
- `POST /api/duel` - guest matchmaking, polling, answers and forfeits
- `/api/word-game/*` - Word guessing game endpoints
- `/api/og` - Open Graph image generation
- `/api/log-error` - Error logging

## 🌐 Deployment

The application is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is private. All rights reserved.

## 👤 Author

**Gaurav** - [@Leapofcode](https://x.com/Leapofcode)

## 🙏 Acknowledgments

- Stock data provided by Yahoo Finance
- Company logos from [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:SVG_logos_of_companies_of_India)
- Giphy for animated feedback
- Firebase for authentication and database

---

**Note:** This project requires API keys for Firebase, Giphy, and optionally AWS S3. Make sure to set up these services before running the application.
