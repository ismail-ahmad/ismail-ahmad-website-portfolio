import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
//   experimental: {
//     agentFeedback: true,
//   },

//   turbopack: {
//     rules: {
//       "*.css": {
//         loaders: ["@tailwindcss/turbopack"],
//         as: "*.css",
//       },
//     },
//   },
//   output: 'export',
//   basePath: '/ismail-ahmad-website-portfolio',
//   images:{
//     unoptimized: true
//   }
// };

const nextConfig:NextConfig = {
  output: 'export', // Next.js 13+; older versions use `next export`
  basePath: '/ismail-ahmad-website-portfolio', // matches https://<user>.github.io/<repo>
  images: { unoptimized: true },
  trailingSlash: true, // helps avoid 404s on static routes
};

export default nextConfig;
