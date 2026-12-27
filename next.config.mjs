import path from "node:path";
import { fileURLToPath } from "node:url";
import createMDX from '@next/mdx'

// The Node build of firebase/firestore loads gRPC and protobufjs, and protobufjs
// creates functions with `new Function()`. Cloudflare Workers reject that at
// request time, so every page that touches Firestore returns 500. The browser
// build uses fetch instead and exposes the same API. Package exports hide
// these files, so resolve them by path.
const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const browserFirestore = path.join(projectRoot, "node_modules/@firebase/firestore/dist/index.esm2017.js");
const browserFirebaseFirestore = path.join(projectRoot, "node_modules/firebase/firestore/dist/esm/index.esm.js");

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configure `pageExtensions` to include markdown and MDX files
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],

  webpack: (config, { isServer }) => {
    if (isServer) {
      config.resolve.alias = {
        ...config.resolve.alias,
        "firebase/firestore$": browserFirebaseFirestore,
        "@firebase/firestore$": browserFirestore,
      };
    }
    return config;
  },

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
