export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/private/",
    },
    sitemap: "https://battlecompare.vercel.app/sitemap.xml",
  };
}
