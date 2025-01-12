export default function sitemap() {
  return [
    {
      url: "https://battlecompare.vercel.app/",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://battlecompare.vercel.app/game/nasdaq-price/easy/",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: "https://battlecompare.vercel.app/game/nasdaq-price/difficult/",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.5,
    },
    {
      url: "https://battlecompare.vercel.app/leaderboard/nasdaq-price/",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    }
  ];
}
