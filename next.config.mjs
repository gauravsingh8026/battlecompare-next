import createMDX from '@next/mdx'
 
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configure `pageExtensions` to include markdown and MDX files
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "media1.giphy.com",
        pathname: "/media/*/giphy.gif",
        search: "",
      },
      {
        protocol: "https",
        hostname: "images.financialmodelingprep.com",
        pathname: "/symbol/**",
      },
      {
        protocol: "https",
        hostname: "battlecompare-stock-symbols.s3.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "media0.giphy.com",
        pathname: "/media/*/giphy.gif",
        search: "",
      },
    ],
  },
};
 
const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
});
 
export default withMDX(nextConfig);

// Only wire OpenNext bindings during local `next dev` — skip during build/CI.
if (process.env.NODE_ENV === "development") {
  const { initOpenNextCloudflareForDev } = await import("@opennextjs/cloudflare");
  initOpenNextCloudflareForDev();
}
