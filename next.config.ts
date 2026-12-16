import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
//   experimental: {
//     agentFeedback: true,
//   },
//   cacheComponents: true,
//   partialPrefetching: true,
//   turbopack: {
//     rules: {
//       "*.css": {
//         loaders: ["@tailwindcss/turbopack"],
//         as: "*.css",
//       },
//     },
//   },
// };

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/ismail-ahmad-website-portfolio',
  assetPrefix: '/ismail-ahmad-website-portfolio/', // add this line
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
