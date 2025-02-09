
import createMDX from '@next/mdx'
 
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configure `pageExtensions` to include markdown and MDX files
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],

  // Optionally, add any other Next.js config below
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
        // pathname: "/symbol/**",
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
  // Add markdown plugins here, as desired
});
 
// Merge MDX config with Next.js config
export default withMDX(nextConfig)

// // https://media0.giphy.com/media/YmUzSPKT2X0DC/giphy.gif?cid=d35af2d4basq2df0m4d59hw1y09wblunr3wt1sl80nww5bsz&ep=v1_gifs_random&rid=giphy.gif&ct=g