import type { NextConfig } from "next";

const linkHeaders = [
  { key: "Link", value: "</llms.txt>; rel=\"describedby\", </llms-full.txt>; rel=\"describedby\", </.well-known/api-catalog>; rel=\"api-catalog\"" },
];

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=(), tools=(self)",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "Content-Signal", value: "search=yes, ai-train=no, use=reference" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://www.google-analytics.com https://ai-vized-chatbot-factory-production-5041.up.railway.app https://challenges.cloudflare.com`,
      "style-src 'self' 'unsafe-inline' https://challenges.cloudflare.com",
      "font-src 'self'",
      "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com",
      "connect-src 'self' https://www.google-analytics.com https://www.googletagmanager.com https://ai-vized-chatbot-factory-production-5041.up.railway.app https://challenges.cloudflare.com",
      "frame-src 'self' https://www.googletagmanager.com https://challenges.cloudflare.com https://maps.google.com",
      "worker-src 'self' blob:",
      "manifest-src 'self'",
      "media-src 'self' blob:",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      "upgrade-insecure-requests",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "www.gravatar.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
    ],
  },
  outputFileTracingIncludes: {
    "/api/launchpad/register": [
      "./public/logo/logo.png",
      "./public/fonts/launchpad/DMSerifDisplay-Regular.ttf",
      "./public/fonts/launchpad/Poppins-Regular.ttf",
      "./public/fonts/launchpad/Poppins-SemiBold.ttf",
      "./public/fonts/launchpad/Poppins-Bold.ttf",
      "./public/fonts/launchpad/IBMPlexMono-SemiBold.ttf",
    ],
  },
  async headers() {
    return [
      {
        source: "/((?!api/|.well-known/|launchpad/verify/).*)",
        headers: [
          ...linkHeaders,
          ...securityHeaders,
          { key: "X-Robots-Tag", value: "index, follow" },
        ],
      },
      {
        source: "/launchpad/verify/:path*",
        headers: [
          ...linkHeaders,
          ...securityHeaders,
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      {
        source: "/(.*)",
        headers: [...linkHeaders, ...securityHeaders],
      },
      {
        source: "/.well-known/api-catalog",
        headers: [{ key: "Content-Type", value: "application/linkset+json" }],
      },
      {
        source: "/api/(.*)",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
