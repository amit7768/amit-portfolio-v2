import type { NextConfig } from "next";

// Same value as PHASE_DEVELOPMENT_SERVER in next/constants. Importing that file
// here breaks the Tailwind build, so the plain string is used instead.
const DEV = "phase-development-server";

export default function config(phase: string): NextConfig {
  return {
    reactStrictMode: true,
    images: { formats: ["image/avif", "image/webp"] },
    // `npm run dev` gets its own folder, so it never overwrites the production
    // build in .next that `npm run start` serves (both can run at the same time).
    distDir: phase === DEV ? ".next-dev" : ".next",
    // Small security wins for every page. netlify.toml sets the same headers for
    // static files; pages are served by Next.js, so they need them here too.
    async headers() {
      return [
        {
          source: "/:path*",
          headers: [
            { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
            { key: "X-Frame-Options", value: "SAMEORIGIN" },
            { key: "X-Content-Type-Options", value: "nosniff" },
            { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
          ],
        },
      ];
    },
  };
}
