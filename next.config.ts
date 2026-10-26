import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The fourteen problems live on /first-question now (DECISIONS.md #42).
  // Permanent: shared /problems links should land on the problems themselves.
  async redirects() {
    return [{ source: "/problems", destination: "/first-question#problems", permanent: true }];
  },
};

export default nextConfig;
