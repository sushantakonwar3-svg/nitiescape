import type { NextConfig } from "next";

// In development, allow the preview host that serves this chat. Pass it as a
// comma-separated list in NEXT_ALLOWED_DEV_ORIGINS; production does not use it.
const allowedDevOrigins = (process.env.NEXT_ALLOWED_DEV_ORIGINS ?? "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const nextConfig: NextConfig = {
  allowedDevOrigins,
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
