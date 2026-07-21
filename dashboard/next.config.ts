import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Pin the workspace root to this app to avoid Next.js picking up a parent
  // lockfile (silences the multiple-lockfiles warning).
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
