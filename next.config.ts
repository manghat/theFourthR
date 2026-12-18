import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The fourteen problems live on /first-question now (DECISIONS.md #42).
  // Permanent: shared /problems links should land on the problems themselves.
  async redirects() {
    return [
      { source: "/problems", destination: "/first-question#problems", permanent: true },
      // Briefly live on 18 Dec 2026, then folded back into `/` (DECISIONS.md #47).
      { source: "/manifesto", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
