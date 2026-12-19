import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Let the dev server answer brand-a.localhost, brand-b.localhost, ... as well as localhost.
  allowedDevOrigins: ['*.localhost'],
  // The root layout lives in app/[brand], so unmatched URLs need app/global-not-found.tsx.
  experimental: { globalNotFound: true, agentUpgrade: false },
  // Keep `next dev` from writing an AGENTS.md into the project.
  agentRules: false,
};

export default nextConfig;
