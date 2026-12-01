import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/**
 * 'unsafe-inline' for scripts is required by Next.js's inline hydration
 * payload on statically rendered pages. A nonce-based policy would force
 * every page to render dynamically. Everything else is locked to 'self'.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "manifest-src 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=(), payment=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  // Lets the test suite build preview and production variants side by side.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  poweredByHeader: false,
  reactStrictMode: true,
  // Old URLs from the first two versions of the site keep working.
  async redirects() {
    return [
      { source: "/writing", destination: "/perspectives", permanent: true },
      { source: "/writing/category/:category", destination: "/perspectives", permanent: true },
      { source: "/writing/:slug", destination: "/perspectives/:slug", permanent: true },
      { source: "/media", destination: "/speaking", permanent: true },
      { source: "/media/bios.txt", destination: "/speaking/media-kit.txt", permanent: true },
      { source: "/ventures", destination: "/work", permanent: true },
      { source: "/principles", destination: "/about#beliefs", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
