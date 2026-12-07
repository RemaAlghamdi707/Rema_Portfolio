import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
  // The root layout lives under /[lang], so unmatched URLs need their own 404 document.
  experimental: { globalNotFound: true },
  // 90 keeps screenshot text sharp. Leaving `search` unset allows the ?v= content hash.
  images: { qualities: [75, 90], localPatterns: [{ pathname: "/images/**" }] },
  turbopack: {
    root: __dirname,
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
  // English is served without a prefix, Arabic under /ar. The "lang" cookie remembers the choice.
  async redirects() {
    const savedArabic = [{ type: "cookie" as const, key: "lang", value: "ar" }];
    return [
      { source: "/", has: savedArabic, destination: "/ar", permanent: false },
      { source: "/projects/:slug", has: savedArabic, destination: "/ar/projects/:slug", permanent: false },
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
    ];
  },
  async rewrites() {
    return [
      { source: "/", destination: "/en" },
      { source: "/projects/:slug", destination: "/en/projects/:slug" },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
