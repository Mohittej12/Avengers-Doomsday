import type { NextConfig } from "next";

// Set only by the GitHub Pages workflow. Vercel and local builds leave it
// unset, so their output is unchanged.
const pagesBasePath = process.env.PAGES_BASE_PATH;

const nextConfig: NextConfig = {
  // This is an imperative Three.js / R3F app. React StrictMode's dev-only
  // double-mount disposes and rebuilds GPU resources (and churns Fast Refresh),
  // which fights the WebGL lifecycle. Off in dev; production is unaffected.
  reactStrictMode: false,
  env: { NEXT_PUBLIC_BASE_PATH: pagesBasePath ?? "" },
  ...(pagesBasePath !== undefined && {
    output: "export",
    basePath: pagesBasePath,
  }),
};

export default nextConfig;
