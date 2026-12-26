import { siteUrl } from "@/utils/site";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/login", "/signup", "/signout"],
    },
    sitemap: siteUrl("/sitemap.xml"),
  };
}
