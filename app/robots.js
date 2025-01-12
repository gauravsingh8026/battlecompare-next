export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/login", "/signup","/signout"],
    },
    sitemap: "https://battlecompare.vercel.app/sitemap.xml",
  };
}
